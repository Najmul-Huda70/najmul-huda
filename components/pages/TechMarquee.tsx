import React from "react";

const TECH_STACK = [
  "Next.js (App Router)",
  "TypeScript",
  "React.js",
  "Node.js",
  "PostgreSQL",
  "Prisma ORM",
  "MongoDB",
  "Express.js",
  "REST APIs",
  "Tailwind CSS",
  "Shadcn UI",
  "Radix UI",
  "Zustand",
  "React Hook Form",
  "Zod",
  "TanStack Table",
  "Core Web Vitals (LCP, INP, CLS)",
  "C++",
  "Git & GitHub",
  "ICPC Problem Solver",
];

export default function TechMarquee() {
  return (
    <div className="w-full pt-8 pb-4 overflow-hidden select-none" aria-label="Technologies and skills">
      <div className="relative w-full flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        {/* Animated Marquee Strip */}
        <div className="flex shrink-0 items-center gap-8 py-2 animate-marquee whitespace-nowrap">
          {TECH_STACK.concat(TECH_STACK).map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-text/75 hover:text-text transition-colors"
            >
              <span className="w-1 h-1 rounded-full bg-text/50" aria-hidden="true" />
              {tech}
            </span>
          ))}
        </div>

        {/* Duplicate track for seamless infinite loop */}
        <div
          className="flex shrink-0 items-center gap-8 py-2 animate-marquee whitespace-nowrap"
          aria-hidden="true"
        >
          {TECH_STACK.concat(TECH_STACK).map((tech, idx) => (
            <span
              key={`${tech}-dup-${idx}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-text/75 hover:text-text transition-colors"
            >
              <span className="w-1 h-1 rounded-full bg-text/50" aria-hidden="true" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
