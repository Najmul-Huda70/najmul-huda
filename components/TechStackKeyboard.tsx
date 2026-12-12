"use client";

import { useEffect, useState, type ReactNode } from "react";
import Keyboard, { type KeyItem } from "@/components/Keyboard";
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
  SiPostman,
  SiPostgresql,
  SiPrisma,
  SiRadixui,
  SiReact,
  SiReacthookform,
  SiRender,
  SiShadcnui,
  SiTanstack,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiZod,
} from "react-icons/si";

export const TECH_STACK_KEYS: KeyItem[][] = [
  [
    { label: "REACT", title: "React.js", icon: SiReact, code: "KeyT" },
    { label: "NEXT", title: "Next.js (App Router)", icon: SiNextdotjs, code: "KeyY" },
    { label: "HTML5", title: "HTML5", icon: SiHtml5, code: "KeyS" },
    { label: "CSS3", title: "CSS3", icon: SiCss, code: "KeyD" },
    { label: "TAILWIND", title: "Tailwind CSS", icon: SiTailwindcss, code: "KeyF" },
    { label: "DAISYUI", title: "DaisyUI", icon: SiDaisyui, code: "KeyG" },
  ],
  [
    { label: "SHADCN", title: "Shadcn UI", icon: SiShadcnui, code: "KeyH" },
    { label: "RADIX", title: "Radix UI", icon: SiRadixui, code: "KeyZ" },
    { label: "RHF", title: "React Hook Form", icon: SiReacthookform, code: "KeyX" },
    { label: "ZOD", title: "Zod", icon: SiZod, code: "KeyC" },
    { label: "T.VIRTUAL", title: "TanStack Virtual", icon: SiTanstack, code: "KeyB" },
    { label: "ZUSTAND", title: "Zustand", code: "KeyN" },
  ],
  [
    { label: "HOOKS", title: "React Hooks", code: "KeyU" },
    { label: "API", title: "API Integration", code: "KeyI" },
    { label: "FETCH/CACHE", title: "Data Fetching & Caching", code: "KeyO" },
    { label: "NODE", title: "Node.js", icon: SiNodedotjs, code: "Digit6" },
    { label: "EXPRESS", title: "Express.js", icon: SiExpress, code: "Digit7" },
    { label: "REST", title: "REST APIs", code: "Digit8" },
  ],
  [
    { label: "POSTGRES", title: "PostgreSQL", icon: SiPostgresql, code: "Digit9" },
    { label: "PRISMA", title: "Prisma ORM", icon: SiPrisma, code: "Digit0" },
    { label: "MONGO", title: "MongoDB", icon: SiMongodb, code: "Numpad1" },
    { label: "JS", title: "JavaScript (ES6+)", icon: SiJavascript, code: "KeyQ" },
    { label: "TS", title: "TypeScript (Generics, Utility Types)", icon: SiTypescript, code: "KeyW" },
    { label: "C++", title: "C++", icon: SiCplusplus, code: "KeyE" },
  ],
  [
    { label: "C", title: "C", icon: SiC, code: "KeyR" },
    { label: "CWV", title: "Core Web Vitals (INP, CLS, LCP)", code: "KeyP" },
    { label: "A11Y", title: "Web Accessibility", code: "Digit5" },
    { label: "GIT", title: "Git", icon: SiGit, code: "Numpad2" },
    { label: "GITHUB", title: "GitHub (PR Workflows & Code Review)", icon: SiGithub, code: "Numpad3" },
    { label: "VERCEL", title: "Vercel", icon: SiVercel, code: "Numpad4" },
  ],
  [
    { label: "RENDER", title: "Render", icon: SiRender, code: "Numpad5" },
    { label: "POSTMAN", title: "Postman", icon: SiPostman, code: "Numpad6" },
    { label: "DEVTOOLS", title: "Chrome DevTools", icon: SiGooglechrome, code: "Numpad7" },
  ],
];

type TechStackKeyboardProps = {
  leftContent?: ReactNode;
  highlightedKeys?: string[];
  onKeySelect?: (skillName: string) => void;
  animateEntrance?: boolean;
  isDismissed?: boolean;
  keyCategoryOrder?: Record<string, number>;
  desktopScale?: number;
};

export default function TechStackKeyboard({
  leftContent,
  highlightedKeys,
  onKeySelect,
  animateEntrance = false,
  isDismissed = false,
  keyCategoryOrder,
  desktopScale = 0.85,
}: TechStackKeyboardProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateMatch = () => setIsMobile(mediaQuery.matches);

    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  const effectiveAnimateEntrance = isMobile ? false : animateEntrance;
  const effectiveIsDismissed = isMobile ? false : isDismissed;

  return (
    <div
      className={
        leftContent
          ? `tech-keyboard-cluster tech-keyboard-cluster--split${
              isMobile ? " tech-keyboard-cluster--no-anim" : ""
            }`
          : `tech-keyboard-cluster${
              isMobile ? " tech-keyboard-cluster--no-anim" : ""
            }`
      }
      style={
        {
          "--kb-desktop-scale": !isMobile ? desktopScale : 1,
        } as React.CSSProperties
      }
      role="group"
      aria-label="Technology skills keyboard"
    >
      {leftContent ? (
        <div className="tech-keyboard-left">{leftContent}</div>
      ) : null}
      <Keyboard
        rows={TECH_STACK_KEYS}
        ariaLabel="Technology skills"
        highlightedKeys={highlightedKeys}
        onKeySelect={onKeySelect}
        animateEntrance={effectiveAnimateEntrance}
        isDismissed={effectiveIsDismissed}
        keyCategoryOrder={keyCategoryOrder}
      />
    </div>
  );
}