"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Work, WorkStatus } from "@/models/types";
import { GithubIcon } from "@/components/shared/SocialIcons";

const STATUS_LABEL: Record<WorkStatus, string> = {
  live: "Live",
  progress: "In Progress",
  archived: "Archived",
};

export default function ProjectCard({
  work,
}: {
  work: Work;
  index?: number;
}) {
  const [imgError, setImgError] = useState(false);
  const visibleTags = work.tags?.slice(0, 6) ?? [];
  const demoHref =
    (typeof work.liveUrl === "string" && work.liveUrl) ||
    (typeof work.demoUrl === "string" && work.demoUrl) ||
    "";

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card overflow-hidden hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg transition-all duration-300">
      {/* Top Image Banner */}
      <div className="relative h-48 sm:h-52 w-full bg-surface2 overflow-hidden border-b border-border shrink-0">
        <span
          className={`absolute top-3 right-3 z-10 font-mono text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm ${
            work.status === "live"
              ? "bg-brand-surface text-black"
              : "bg-bg text-text2 border border-border"
          }`}
        >
          {STATUS_LABEL[work.status]}
        </span>

        {work.image?.[0] && !imgError ? (
          <Image
            src={work.image[0]}
            alt={work.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            onError={() => setImgError(true)}
          />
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

        {/* Tech Stack Pills */}
        {visibleTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full border border-brand/35 bg-brand-surface/20 dark:bg-brand/15 text-brand"
              >
                {tag}
              </span>
            ))}
            {(work.tags?.length ?? 0) > 6 && (
              <span className="font-mono text-[11px] text-text3 px-2 py-1">
                +{(work.tags?.length ?? 0) - 6}
              </span>
            )}
          </div>
        )}

        {/* Bottom 2-Button Row: Code & Demo */}
        <div className="mt-auto pt-2 grid grid-cols-2 gap-3">
          {work.githubUrl ? (
            <Link
              href={work.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 dark:bg-surface2 text-white border border-border font-sans text-xs sm:text-sm font-medium py-2.5 px-4 hover:bg-neutral-800 dark:hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors"
            >
              <GithubIcon size={15} />
              <span>Code</span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-surface2 text-text3 border border-border font-sans text-xs sm:text-sm font-medium py-2.5 px-4 opacity-60 cursor-not-allowed"
            >
              <GithubIcon size={15} />
              <span>Private</span>
            </span>
          )}

          {demoHref ? (
            <Link
              href={demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-surface text-black font-sans text-xs sm:text-sm font-medium py-2.5 px-4 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demo</span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-surface2 text-text3 border border-border font-sans text-xs sm:text-sm font-medium py-2.5 px-4 opacity-60 cursor-not-allowed"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Demo</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
