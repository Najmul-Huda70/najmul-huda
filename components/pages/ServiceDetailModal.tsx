"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";

export interface ServiceDetailData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  moreCount: number;
  allFeatures: string[];
  stack: string[];
  image: string;
}

interface ServiceDetailModalProps {
  service: ServiceDetailData | null;
  onClose: () => void;
}

export default function ServiceDetailModal({
  service,
  onClose,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [service, onClose]);

  if (!service || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Modal Window */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className="relative w-full max-w-2xl max-h-[88vh] bg-bg border border-border rounded-2xl overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-border bg-surface shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-brand-surface" />
            </div>
            <span className="font-mono text-xs text-text2 truncate">
              service-details
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-8 h-8 rounded-lg border border-border bg-bg flex items-center justify-center text-text2 hover:text-text hover:border-brand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-brand font-medium mb-1.5">
              {service.subtitle}
            </p>
            <h2
              id="service-modal-title"
              className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-text mb-3"
            >
              {service.title}
            </h2>
            <p className="font-sans text-sm sm:text-[15px] text-text2 leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* What's Included */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase text-text3 mb-3">
              What&apos;s Included
            </h3>
            <ul className="space-y-2.5">
              {service.allFeatures.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-sans text-sm text-text2 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-md bg-brand-surface/25 dark:bg-brand/15 border border-brand/30 flex items-center justify-center text-brand shrink-0 mt-0.5">
                    <Check className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="font-mono text-[11px] tracking-[0.14em] uppercase text-text3 mb-3">
              Technologies &amp; Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {service.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-md border border-border bg-card text-text2"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-border bg-surface shrink-0">
          <span className="font-mono text-[11px] text-text3 hidden sm:inline">
            Press ESC to close
          </span>

          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-border bg-bg text-text2 font-sans text-xs sm:text-sm font-medium hover:text-text hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
            >
              Close
            </button>
            <Link
              href="/contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-brand-surface text-black font-sans text-xs sm:text-sm font-medium hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-all"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
