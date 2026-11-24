"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FilterPillsItem {
  id: string;
  label: string;
  count?: number;
}

interface FilterPillsProps {
  items: FilterPillsItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function FilterPills({
  items,
  selectedId,
  onSelect,
  className,
}: FilterPillsProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none",
        className
      )}
    >
      {items.map((item) => {
        const isActive =
          selectedId.toLowerCase() === item.id.toLowerCase();
        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs border transition-all whitespace-nowrap font-sans font-medium",
              isActive
                ? "bg-[var(--btn-bg)] text-[var(--btn-text)] border-[var(--btn-bg)]"
                : "border-border bg-card text-muted hover:text-text hover:border-text/40"
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  "ml-1.5 text-[10px] px-1.5 py-0.2 rounded-full",
                  isActive
                    ? "bg-[var(--btn-text)]/20 text-[var(--btn-text)]"
                    : "bg-surface2 text-muted"
                )}
              >
                {item.count}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
