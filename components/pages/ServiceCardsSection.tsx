"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ChevronRight,
  LayoutGrid,
  Monitor,
  Server,
  type LucideIcon,
} from "lucide-react";
import type { ServiceDetailData } from "./ServiceDetailModal";
import { Button } from "@/components/ui/button";

const ServiceDetailModal = dynamic(() => import("./ServiceDetailModal"), {
  ssr: false,
});

interface ServiceCardEntry extends ServiceDetailData {
  icon: LucideIcon;
}

const SERVICE_CARDS: ServiceCardEntry[] = [
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    subtitle: "End-to-End Architecture",
    description:
      "Building scalable end-to-end web applications with Next.js App Router, TypeScript, Node.js, and PostgreSQL or MongoDB.",
    features: [
      "Next.js (App Router) & TypeScript",
      "React Server & Client Components",
      "PostgreSQL, Prisma ORM & MongoDB",
    ],
    moreCount: 3,
    allFeatures: [
      "End-to-end Next.js (App Router) & TypeScript (Generics, Utility Types) applications",
      "Clean separation of React Server & Client Components for fast initial loads",
      "Normalized, zero-redundancy database modeling with PostgreSQL, Prisma ORM & MongoDB",
      "API integration, data fetching & caching with Zustand and React Hooks",
      "Git & GitHub PR workflows, code reviews, and deployment on Vercel & Render",
    ],
    stack: [
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Server Components",
      "PostgreSQL",
      "Prisma ORM",
      "MongoDB",
      "Zustand",
      "Git / GitHub",
      "Vercel & Render",
    ],
    icon: LayoutGrid,
    image: "/image/Neon Isometric Cloud Network Architecture.png",
  },
  {
    id: "frontend",
    title: "Frontend & UI Engineering",
    subtitle: "Accessible & Responsive Interfaces",
    description:
      "Crafting mobile-first, WCAG-accessible interfaces using React.js, Tailwind CSS, Shadcn UI, Radix UI, and type-safe forms.",
    features: [
      "Tailwind CSS, Shadcn UI & Radix UI",
      "React Hook Form & Zod Validation",
      "TanStack Table, Virtual & Zustand",
    ],
    moreCount: 2,
    allFeatures: [
      "Responsive, mobile-first interfaces built with React.js, HTML5, CSS3 & Tailwind CSS",
      "Accessible, composable component systems using Shadcn UI, Radix UI & DaisyUI",
      "Type-safe form handling and schema validation with React Hook Form & Zod",
      "High-performance data tables and virtualized lists using TanStack Table & TanStack Virtual",
      "Predictable state management with Zustand, custom React Hooks, and Web Accessibility",
    ],
    stack: [
      "React.js",
      "Tailwind CSS",
      "Shadcn UI",
      "Radix UI",
      "DaisyUI",
      "React Hook Form",
      "Zod",
      "TanStack Table",
      "TanStack Virtual",
      "Zustand",
    ],
    icon: Monitor,
    image: "/image/Futuristic Neon Lime UI Dashboard.png",
  },
  {
    id: "backend-perf",
    title: "Backend, API & Performance",
    subtitle: "Speed, Security & Core Web Vitals",
    description:
      "Designing secure REST APIs, zero-redundancy schemas, and optimizing Core Web Vitals (LCP, INP, CLS) with clean caching.",
    features: [
      "Node.js, Express.js & REST APIs",
      "Core Web Vitals (LCP, INP, CLS)",
      "Code Splitting, Lazy Loading & A11y",
    ],
    moreCount: 2,
    allFeatures: [
      "Secure REST API development with Node.js, Express.js, and Postman-tested endpoints",
      "Core Web Vitals optimization (INP, CLS, LCP) verified with Chrome DevTools",
      "Code splitting, lazy loading, React performance optimization & image optimization",
      "Efficient backend logic backed by C/C++ and competitive programming (ICPC & 3 IUPC contests)",
      "Clear communication, structured PR workflows, and reliable production delivery",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Core Web Vitals",
      "Code Splitting",
      "Lazy Loading",
      "Image Optimization",
      "Web Accessibility",
      "Postman",
      "Chrome DevTools",
      "C / C++",
    ],
    icon: Server,
    image: "/image/Neon Green Server Performance Network.png",
  },
];

function CardVisualBanner({
  image,
  title,
  icon: Icon,
  priority = false,
}: {
  image: string;
  title: string;
  icon: LucideIcon;
  priority?: boolean;
}) {
  return (
    <div className="relative h-44 sm:h-48 w-full bg-surface2 border-b border-border overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 380px"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Floating circular icon badge */}
      <span className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full border border-border bg-bg shadow-md flex items-center justify-center text-text group-hover:border-brand group-hover:text-brand transition-colors duration-200">
        <Icon className="w-4 h-4" aria-hidden="true" />
      </span>
    </div>
  );
}

export default function ServiceCardsSection() {
  const [selectedService, setSelectedService] =
    useState<ServiceDetailData | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICE_CARDS.map((card, index) => (
          <article
            key={card.id}
            className="group flex flex-col justify-between rounded-2xl border border-brand/45 bg-card overflow-hidden hover:-translate-y-1 hover:border-brand hover:shadow-lg transition-all duration-300"
          >
            <div>
              <CardVisualBanner
                image={card.image}
                title={card.title}
                icon={card.icon}
                priority={index === 0}
              />

              <div className="p-5 sm:p-6">
                <h2 className="font-sans text-lg font-bold tracking-tight text-text pb-3 mb-3 border-b border-brand/30">
                  {card.title}
                </h2>

                <p className="font-sans text-xs sm:text-sm text-text2 leading-relaxed mb-4">
                  {card.description}
                </p>

                <ul className="space-y-2 mb-3">
                  {card.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 font-sans text-xs text-text2"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-brand shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <p className="font-mono text-[11px] text-text3">
                  +{card.moreCount} more features
                </p>
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-5 sm:pb-6">
              <Button
                type="button"
                variant="brand"
                onClick={() => setSelectedService(card)}
                aria-label={`Learn more about ${card.title}`}
                className="w-full"
              >
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>

      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </>
  );
}
