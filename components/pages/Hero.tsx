import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site-config";
import ResumeButton from "../shared/ResumeModal";
import RotatingHeadline from "./RotatingHeadline";
import TechMarquee from "./TechMarquee";
import FastSectionSnap from "./FastSectionSnap";
import ScrollIndicator from "./ScrollIndicator";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col justify-between items-center min-h-[calc(100vh-65px)] pt-12 pb-6 overflow-hidden snap-start"
      aria-label="Introduction"
    >
      {/* Fast flip snap trigger to next section */}
      <FastSectionSnap />
      {/* 1. Dot grid background (Vercel/Linear style, radial fade towards edges) */}
      <div
        className="hero-dot-grid absolute inset-0 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Main Hero Content (Avatar, Name, Title, Typewriter, CTAs) */}
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center my-auto">
        {/* Top: Small size image box */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-border bg-card shrink-0 shadow-sm mb-5">
          <Image
            src="/image/najmul2.png"
            alt={`Portrait of ${SITE.name}`}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 96px, 112px"
            className="object-cover object-top"
          />
        </div>

        {/* Name */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-text leading-tight mb-2 select-text">
          {SITE.name}
        </h1>

        {/* Designation */}
        <p className="text-base sm:text-lg text-text/80 font-medium mb-3 select-text">
          Full Stack Developer / B.Sc in CSE
        </p>

        {/* Dynamic Value Proposition Headline (Typewriter effect) */}
        <RotatingHeadline />

        {/* Action Buttons: Primary (View Project) & Secondary (Resume) */}
        <div className="flex items-center justify-center gap-4 text-sm font-medium">
          <Button asChild variant="default" size="default">
            <Link href="/projects">
              View Project
            </Link>
          </Button>

          <ResumeButton
            resumeUrl={SITE.resumeUrl}
            label="Resume ↗"
            buttonVariant="secondary"
          />
        </div>
      </div>

      {/* Bottom Area: Tech Stack Marquee & Scroll Indicator */}
      <div className="relative z-10 w-full flex flex-col items-center mt-auto">
        {/* 2. Tech stack marquee (hero-r niche) */}
        <TechMarquee />

        {/* 3. Scroll indicator (halka bounce animation shoho, no URL hash change) */}
        <ScrollIndicator />
      </div>
    </section>
  );
}
