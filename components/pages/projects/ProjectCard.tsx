"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Work, WorkStatus } from "@/models/types";
import { GithubIcon } from "@/components/shared/SocialIcons";
import { Button } from "@/components/ui/button";

const STATUS_LABEL: Record<WorkStatus, string> = {
  live: "Live",
  progress: "In Progress",
  archived: "Archived",
};

export default function ProjectCard({
  work,
  index = 0,
  intervalMs = 3000,
}: {
  work: Work;
  index?: number;
  intervalMs?: number;
}) {
  const images = useMemo(
    () => (work.image ?? []).filter(Boolean),
    [work.image]
  );
  const hasMultipleImages = images.length > 1;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [failedIndices, setFailedIndices] = useState<Set<number>>(new Set());

  const visibleTags = work.tags?.slice(0, 6) ?? [];
  const demoHref =
    (typeof work.liveUrl === "string" && work.liveUrl) ||
    (typeof work.demoUrl === "string" && work.demoUrl) ||
    "";

  useEffect(() => {
    setActiveImageIndex(0);
    setFailedIndices(new Set());
  }, [work._id]);

  useEffect(() => {
    if (!hasMultipleImages || !intervalMs) return;

    const timer = window.setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [hasMultipleImages, images.length, intervalMs]);

  const currentImageSrc = images[activeImageIndex];
  const isCurrentImageBroken = failedIndices.has(activeImageIndex);

  const handleImageError = () => {
    setFailedIndices((prev) => {
      const next = new Set(prev);
      next.add(activeImageIndex);
      return next;
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-card overflow-hidden hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg transition-all duration-300"
    >
      {/* Top Image Banner — Fixed 16:9 Aspect Ratio */}
      <div className="relative aspect-video w-full bg-surface2 overflow-hidden border-b border-border shrink-0">
        <span
          className={`absolute top-3 right-3 z-20 font-mono text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm ${work.status === "live"
            ? "bg-brand-surface text-black"
            : "bg-bg text-text2 border border-border"
            }`}
        >
          {STATUS_LABEL[work.status]}
        </span>

        {currentImageSrc && !isCurrentImageBroken ? (
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={`${work._id}-${activeImageIndex}`}
              initial={{ y: "100%", opacity: 0.85 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0.85 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              <Image
                src={currentImageSrc}
                alt={`${work.title} preview ${activeImageIndex + 1}`}
                fill
                priority={index === 0 && activeImageIndex === 0}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                onError={handleImageError}
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-3xl text-muted opacity-40">◆</span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h2 className="font-sans text-lg sm:text-xl font-bold tracking-tight text-text mb-2 line-clamp-2 group-hover:text-brand transition-colors">
          {work.title}
        </h2>

        <p className="font-sans text-xs sm:text-sm text-text2 leading-relaxed line-clamp-3 mb-4">
          {work.short_description}
        </p>

        {/* Tech Stack — Solid Brand Pills */}
        {visibleTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="
          inline-flex items-center
          rounded-full
          bg-brand-surface
          px-3 py-1
          font-mono text-[10px]
          font-semibold leading-tight
          text-black
          whitespace-nowrap
          shadow-sm
          transition-all duration-200
          hover:brightness-95
          hover:shadow-md
        "
              >
                {tag}
              </span>
            ))}

            {(work.tags?.length ?? 0) > 6 && (
              <span
                className="
          inline-flex items-center
          rounded-full
          border border-border
          bg-surface2
          px-2.5 py-1
          font-mono text-[10px]
          font-medium
          text-text3
        "
              >
                +{work.tags!.length - 6}
              </span>
            )}
          </div>
        )}

        {/* Bottom 2-Button Row: Code & Demo */}
        <div className="mt-auto pt-2 grid grid-cols-2 gap-3">
          {work.githubUrl ? (
            <Button asChild variant="dark" className="w-full">
              <Link
                href={work.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code for ${work.title}`}
              >
                <GithubIcon size={15} />
                <span>Code</span>
              </Link>
            </Button>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface2 text-text3 border border-border font-sans text-xs sm:text-sm font-medium py-2.5 px-4 opacity-60 cursor-not-allowed"
            >
              <GithubIcon size={15} />
              <span>Private</span>
            </span>
          )}

          {demoHref ? (
            <Button asChild variant="brand" className="w-full">
              <Link
                href={demoHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View live demo for ${work.title}`}
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Demo</span>
              </Link>
            </Button>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-surface2 text-text3 border border-border font-sans text-xs sm:text-sm font-medium py-2.5 px-4 opacity-60 cursor-not-allowed"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demo</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}