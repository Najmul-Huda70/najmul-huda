"use client";

import Image from "next/image";
import type { EducationItem } from "@/models/types";
import EmptyState from "@/components/shared/EmptyState";
import { Award, GraduationCap } from "lucide-react";

export default function EducationSection({ items }: { items: EducationItem[] }) {
  if (!items || items.length === 0) {
    return (
      <EmptyState
        badge="[ UPCOMING EDUCATION ]"
        title="Upcoming Academic Journey"
        description="Education history and academic qualification details are currently being updated. Coming soon!"
      />
    );
  }

  return (
    <div className="py-2 max-w-4xl mx-auto space-y-4">
      {items.map((item, index) => {
        const isCurrent =
          item.period.toLowerCase().includes("running") ||
          item.period.toLowerCase().includes("present");

        return (
          <article
            key={item._id || index}
            className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm hover:border-brand/40 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Left: Logo + Degree + Institution */}
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-border bg-white p-1.5 shadow-sm flex items-center justify-center shrink-0">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt={item.institution}
                      width={52}
                      height={52}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  ) : (
                    <GraduationCap
                      className="w-6 h-6 text-black"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="font-sans text-base sm:text-lg font-bold tracking-tight text-text leading-snug">
                    {item.degree}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-text2 mt-1">
                    {item.institution}
                    {item.fieldOfStudy ? ` · ${item.fieldOfStudy}` : ""}
                  </p>
                </div>
              </div>

              {/* Right: Status Pill + Period + Grade */}
              <div className="flex sm:flex-col sm:items-end justify-between items-center gap-2 shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-border">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-md border ${
                    isCurrent
                      ? "bg-brand-surface/20 border-brand/35 text-brand"
                      : "bg-surface2 border-border text-text2"
                  }`}
                >
                  {isCurrent && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-brand-surface animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                  <span>{isCurrent ? "Pursuing" : "Completed"}</span>
                </span>

                <span className="font-mono text-xs text-text3">
                  {item.period}
                </span>

                {item.grade && (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-brand">
                    <Award className="w-3 h-3" aria-hidden="true" />
                    <span>{item.grade}</span>
                  </span>
                )}
              </div>
            </div>

            {item.description && (
              <p className="mt-4 pt-4 border-t border-border font-sans text-xs sm:text-sm text-text2 leading-relaxed">
                {item.description}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
