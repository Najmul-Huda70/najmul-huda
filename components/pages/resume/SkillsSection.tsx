"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { useReducedMotion } from "framer-motion";
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiDaisyui,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiRadixui,
  SiReact,
  SiReacthookform,
  SiRender,
  SiShadcnui,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";
import {
  Accessibility,
  Code2,
  Database,
  Gauge,
  Globe,
  Layers,
  Webhook,
} from "lucide-react";
import type { SkillItem } from "@/models/types";
import EmptyState from "@/components/shared/EmptyState";
import TechStackKeyboard from "@/components/TechStackKeyboard";

const CATEGORY_ORDER = [
  "Frontend & State",
  "Backend & Database",
  "Languages",
  "Performance & Tools",
] as const;

const SKILL_ICONS: Record<string, IconType> = {
  // Languages
  "lang-js": SiJavascript,
  "lang-ts": SiTypescript,
  "lang-cpp": SiCplusplus,
  "lang-c": SiC,
  // Frontend & State
  "fe-react": SiReact,
  "fe-next": SiNextdotjs,
  "fe-html": SiHtml5,
  "fe-css": SiCss,
  "fe-tw": SiTailwindcss,
  "fe-daisy": SiDaisyui,
  "fe-shadcn": SiShadcnui,
  "fe-radix": SiRadixui,
  "fe-rhf": SiReacthookform,
  "fe-zod": SiZod,
  "fe-tanstack-virtual": SiTanstack,
  "state-zustand": Layers,
  "state-hooks": Code2,
  "state-api": Webhook,
  "state-cache": Database,
  // Backend & Database
  "be-node": SiNodedotjs,
  "be-express": SiExpress,
  "be-rest": Globe,
  "be-pg": SiPostgresql,
  "be-prisma": SiPrisma,
  "be-mongo": SiMongodb,
  // Performance & Tools
  "perf-cwv": Gauge,
  "perf-a11y": Accessibility,
  "tools-git": SiGit,
  "tools-github": SiGithub,
  "tools-vercel": SiVercel,
  "tools-render": SiRender,
  "tools-postman": SiPostman,
  "tools-devtools": SiGooglechrome,
};

export default function SkillsSection({ skills }: { skills: SkillItem[] }) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollFrameRef = useRef<number | null>(null);
  const scrollLockUntilRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const groupedCategories = useMemo(() => {
    if (!skills || skills.length === 0) return [];

    const byCategory = new Map<string, SkillItem[]>();
    for (const skill of skills) {
      const list = byCategory.get(skill.category) ?? [];
      list.push(skill);
      byCategory.set(skill.category, list);
    }

    const orderedNames = [
      ...CATEGORY_ORDER.filter((cat) => byCategory.has(cat)),
      ...Array.from(byCategory.keys()).filter(
        (cat) => !CATEGORY_ORDER.includes(cat as (typeof CATEGORY_ORDER)[number]),
      ),
    ];

    return orderedNames.map((category) => ({
      category,
      items: (byCategory.get(category) ?? []).sort(
        (a, b) => (a.order ?? 0) - (b.order ?? 0),
      ),
    }));
  }, [skills]);

  useEffect(() => {
    if (groupedCategories.length <= 1) return;

    const updateActiveOnScroll = () => {
      if (scrollFrameRef.current !== null) return;

      scrollFrameRef.current = window.requestAnimationFrame(() => {
        scrollFrameRef.current = null;

        if (sectionRef.current) {
          const sectionRect = sectionRef.current.getBoundingClientRect();
          const dismissThreshold = Math.min(440, window.innerHeight * 0.48);
          const dismissed = sectionRect.bottom < dismissThreshold;
          setIsDismissed((prev) => (prev === dismissed ? prev : dismissed));
        }

        if (Date.now() < scrollLockUntilRef.current) return;

        const focusY = window.innerHeight * 0.38;
        let bestIndex = 0;
        let bestDistance = Number.POSITIVE_INFINITY;

        cardRefs.current.forEach((el, index) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - focusY);
          if (distance < bestDistance) {
            bestDistance = distance;
            bestIndex = index;
          }
        });

        setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
      });
    };

    updateActiveOnScroll();
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("resize", updateActiveOnScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("resize", updateActiveOnScroll);
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
        scrollFrameRef.current = null;
      }
    };
  }, [groupedCategories.length]);

  const safeIndex =
    groupedCategories.length > 0
      ? Math.min(activeIndex, groupedCategories.length - 1)
      : 0;
  const highlightedKeys = useMemo(
    () => groupedCategories[safeIndex]?.items.map((item) => item.name) ?? [],
    [groupedCategories, safeIndex],
  );
  const keyCategoryOrder = useMemo(() => {
    const map: Record<string, number> = {};
    groupedCategories.forEach((group, groupIndex) => {
      group.items.forEach((item) => {
        map[item.name] = groupIndex;
      });
    });
    return map;
  }, [groupedCategories]);

  if (!skills || skills.length === 0) {
    return (
      <EmptyState
        badge="[ UPCOMING SKILLS ]"
        title="Upcoming Skill Metrics"
        description="Detailed skill proficiencies and technology stack are currently being updated. Coming soon!"
      />
    );
  }

  const leftContent = (
    <div className="space-y-5 lg:pb-10">
      {groupedCategories.map((group, groupIndex) => {
        const isActive = groupIndex === safeIndex;
        return (
          <div
            key={group.category}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            ref={(el) => {
              cardRefs.current[groupIndex] = el;
            }}
            onClick={() => setActiveIndex(groupIndex)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveIndex(groupIndex);
              }
            }}
            className={`relative w-full overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:p-7 ${
              isActive
                ? "border-brand/75 bg-gradient-to-br from-card via-card to-brand/[0.06] shadow-[0_0_24px_rgb(var(--brand)/0.14)] opacity-100"
                : "border-border bg-gradient-to-br from-card via-card to-surface2/60 shadow-sm opacity-75 hover:opacity-100 hover:border-brand/40"
            }`}
          >
            <div
              className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity duration-300 ${
                isActive ? "via-brand opacity-100" : "via-brand/40 opacity-50"
              }`}
              aria-hidden="true"
            />

            <h3
              className={`font-sans text-lg sm:text-xl font-bold tracking-tight transition-colors duration-300 ${
                isActive ? "text-brand" : "text-text"
              }`}
            >
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {group.items.map((skill, index) => {
                const Icon = (skill._id && SKILL_ICONS[skill._id]) || Code2;
                return (
                  <span
                    key={skill._id || `${skill.name}-${index}`}
                    className={`group inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs sm:text-[13px] font-medium transition-all duration-200 hover:border-brand hover:bg-brand/10 hover:text-text hover:shadow-[0_0_12px_rgb(var(--brand)/0.22)] ${
                      isActive
                        ? "border-brand/40 bg-brand/[0.06] text-text"
                        : "border-border bg-surface2/40 text-text2"
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 transition-colors duration-200 group-hover:text-brand ${
                        isActive ? "text-brand" : "text-text2/80"
                      }`}
                      aria-hidden="true"
                    />
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );

  const handleKeySelect = (skillName: string) => {
    const targetIndex = groupedCategories.findIndex((group) =>
      group.items.some((item) => item.name === skillName),
    );
    if (targetIndex === -1) return;

    scrollLockUntilRef.current = Date.now() + 700;
    setActiveIndex(targetIndex);
    cardRefs.current[targetIndex]?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  return (
    <div ref={sectionRef} className="py-2">
      <TechStackKeyboard
        leftContent={leftContent}
        highlightedKeys={highlightedKeys}
        onKeySelect={handleKeySelect}
        animateEntrance
        isDismissed={isDismissed}
        keyCategoryOrder={keyCategoryOrder}
      />
    </div>
  );
}
