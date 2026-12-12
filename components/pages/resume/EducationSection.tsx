"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CheckCircle2, GraduationCap, MapPin } from "lucide-react";

type Item = {
  id: string;
  period: string;
  title: string;
  org: string;
  description?: string;
  logo?: string;
  current?: boolean;
};

const items: Item[] = [
  {
    id: "01",
    period: "2023 - Present",
    title: "BSc in Computer Science & Engineering",
    org: "Netrokona University, Bangladesh",
    description:
      "Pursuing a BSc in Computer Science & Engineering (currently in 3rd year) with coursework in DSA, Algorithm Design & Analysis, DBMS, and Software Engineering. Passionate about problem-solving and full-stack development, with onsite contest experience in ICPC and 3 IUPCs.",
    logo: "/images/education/neu.png",
    current: true,
  },
  {
    id: "02",
    period: "2019 - 2021",
    title: "Higher Secondary School Certificate (HSC)",
    org: "Royal Media College, Mymensingh",
    description:
      "Completed Higher Secondary education in the Science group with a strong foundation in Physics, Chemistry, and Higher Mathematics.",
    logo: "/images/education/rmc.png",
  },
  {
    id: "03",
    period: "2017 - 2019",
    title: "Secondary School Certificate (SSC)",
    org: "Birisiri P.C Nall Memorial High School, Durgapur",
    description:
      "Completed Secondary School education in the Science group, building core analytical skills in mathematics and general science.",
    logo: "/images/education/ssc.png",
  },
];

function getInitials(org: string) {
  return org
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");
}

function LogoBadge({
  src,
  org,
  current,
}: {
  src?: string;
  org: string;
  current?: boolean;
}) {
  return (
    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-card p-1 shadow-sm sm:h-12 sm:w-12">
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white text-neutral-700">
        {src ? (
          <Image
            src={src}
            alt={`${org} logo`}
            width={40}
            height={40}
            className="h-full w-full object-contain p-1"
          />
        ) : (
          <span className="text-xs font-bold">{getInitials(org)}</span>
        )}
      </div>
      {current && (
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[rgb(var(--brand))] ring-2 ring-card" />
      )}
    </div>
  );
}

function TimelineCard({
  item,
  side,
  index,
}: {
  item: Item;
  side: "left" | "right";
  index: number;
}) {
  const isLeft = side === "left";
  const isCurrent = Boolean(item.current);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, y: 24, x: isLeft ? -16 : 16 }
      }
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
      }
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative overflow-hidden rounded-2xl border p-5 text-text shadow-sm transition-[border-color,background-color,box-shadow] duration-300 sm:p-6 ${
        isCurrent
          ? "border-brand/45 bg-gradient-to-br from-card via-card to-brand/[0.08] shadow-[0_12px_36px_rgb(var(--brand)/0.08)]"
          : "border-border bg-gradient-to-br from-card via-card to-surface2/35"
      } hover:border-brand/55 hover:shadow-lg`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className={`absolute top-5 hidden h-3 w-3 rotate-45 border-border bg-card md:block ${
          isLeft ? "-right-1.5 border-r border-t" : "-left-1.5 border-b border-l"
        }`}
      />

  

      <div className="flex flex-col gap-1 sm:flex-wrap sm:items-start sm:justify-between">
        <h3 className="min-w-0 font-sans text-lg font-bold leading-snug tracking-tight text-text transition-colors duration-300 group-hover:text-brand sm:text-lg">
          {item.title}
        </h3>
        <span className="w-fit shrink-0  px-2.5 py-1.5 font-mono text-[10px] font-medium text-text2 sm:text-[11px]">
          {item.period}
        </span>
      </div>

      {item.description && (
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text2">
          {item.description}
        </p>
      )}

      <div className="mt-5 flex items-center gap-2.5 border-t border-border/80 pt-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand/25 bg-brand/[0.08] text-brand">
          {isCurrent ? (
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
        <span className="text-xs font-medium leading-relaxed text-text2 sm:text-sm">
          {item.org}
        </span>
      </div>
    </motion.article>
  );
}

export default function ScrollTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(progress, "change", (value) => {
    const index = Math.max(
      0,
      Math.min(items.length - 1, Math.floor(value * items.length))
    );
    setActive(index);
  });

  const markerY = useTransform(progress, (value) => {
    const clampedValue = Math.max(0, Math.min(1, value));
    return `${clampedValue * 100}%`;
  });
  const activeItem = items[active] || items[0];

  return (
    <section
      aria-label="Education timeline"
      className="px-1 py-3 sm:px-2 sm:py-5"
    >
      <div className="mx-auto max-w-5xl">
        <div ref={trackRef} className="relative">
          <div className="absolute bottom-0 left-[21px] top-0 w-px bg-border md:hidden" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-[21px] top-0 w-px origin-top bg-[rgb(var(--brand))] md:hidden"
          />

          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-border md:block" />
          <motion.div
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-1/2 top-0 hidden w-px origin-top -translate-x-1/2 bg-[rgb(var(--brand))] md:block"
          />

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 md:block"
            style={{ top: markerY }}
          >
            <LogoBadge
              key={activeItem.id}
              src={activeItem.logo}
              org={activeItem.org}
              current={activeItem.current}
            />
          </motion.div>

          <div className="space-y-8 md:space-y-10">
            {items.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-[44px_minmax(0,1fr)] items-start gap-3 md:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] md:gap-6"
                >
                  <div className="flex justify-center pt-1 md:hidden">
                    <LogoBadge
                      src={item.logo}
                      org={item.org}
                      current={item.current}
                    />
                  </div>
                  <div className="md:hidden">
                    <TimelineCard item={item} side="right" index={index} />
                  </div>

                  <div className="hidden md:block">
                    {isLeft && (
                      <TimelineCard item={item} side="left" index={index} />
                    )}
                  </div>
                  <div className="hidden justify-center pt-1 md:flex">
                    <LogoBadge
                      src={item.logo}
                      org={item.org}
                      current={item.current}
                    />
                  </div>
                  <div className="hidden md:block">
                    {!isLeft && (
                      <TimelineCard item={item} side="right" index={index} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
