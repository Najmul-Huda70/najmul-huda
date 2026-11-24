"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  badge?: string;
  title?: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  className?: string;
}

export default function EmptyState({
  badge = "[ UPCOMING ]",
  title = "Upcoming Content",
  description = "Content is currently being prepared and will be published soon. Please check back later!",
  actionHref,
  actionLabel,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`py-16 px-6 text-center border border-dashed border-border rounded-xl bg-card flex flex-col items-center justify-center my-6 ${className}`}
    >
      <div className="w-12 h-12 rounded-full bg-surface2 border border-border flex items-center justify-center text-text mb-4">
        <Sparkles size={20} />
      </div>

      <p className="font-mono text-[11px] tracking-[2px] text-muted uppercase mb-2">
        {badge}
      </p>

      <h3 className="font-serif italic text-2xl text-text mb-2">
        {title}
      </h3>

      <p className="text-muted text-xs sm:text-sm max-w-[440px] leading-relaxed mb-6 font-sans">
        {description}
      </p>

      {actionHref && actionLabel && (
        <Button asChild variant="outline" size="sm">
          <Link href={actionHref}>
            {actionLabel}
          </Link>
        </Button>
      )}
    </div>
  );
}
