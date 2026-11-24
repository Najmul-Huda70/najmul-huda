"use client";

import { useTransition } from "react";
import { toggleFeatured } from "@/lib/action";

export default function FeaturedToggle({
  projectId,
  featured,
}: {
  projectId: string;
  featured: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    if (!projectId) return;
    startTransition(async () => {
      await toggleFeatured(projectId, featured);
    });
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className={`font-mono text-[10px] px-2.5 py-1 rounded-full border transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-wait
        ${
          featured
            ? "text-[var(--btn-text)] bg-[var(--btn-bg)] border-[var(--btn-bg)]"
            : "text-muted bg-surface2 border-border hover:border-text/50 hover:text-text"
        }`}
    >
      <span className="flex items-center gap-1.5">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            featured ? "bg-[var(--btn-text)]" : "bg-muted"
          }`}
        />
        {isPending ? "..." : featured ? "YES" : "NO"}
      </span>
    </button>
  );
}
