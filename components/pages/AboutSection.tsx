"use client";

import Link from "next/link";
import { SITE } from "@/lib/site-config";
import ResumeButton from "../shared/ResumeModal";
import { WatermarkHeading } from "@/components/ui/watermark-heading";
import {
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionWrapper";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 border-t border-border snap-start"
      aria-label="About"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.45fr_1fr] gap-10 lg:gap-16 items-center">
        {/* LEFT — Watermark heading */}
        <RevealOnScroll delay={0.1} className="flex justify-center lg:justify-start">
          <WatermarkHeading watermark="ABOUT" heading="About me" />
        </RevealOnScroll>

        {/* RIGHT — Bio content */}
        <div>
          <RevealOnScroll delay={0.15}>
            <p className="font-sans text-text2 text-sm sm:text-base leading-[1.8] mb-5 max-w-2xl">
              Hi, I&apos;m{" "}
              <span className="font-semibold text-text">Najmul Huda</span> — a
              Computer Science student from National University with a deep interest in{" "}
              <span className="font-semibold text-brand">
                software development and problem-solving
              </span>
              . I enjoy building projects that mix creativity with logic, from
              web apps to algorithmic challenges.
            </p>

            <p className="font-sans text-text2 text-sm sm:text-base leading-[1.8] mb-8 max-w-2xl">
              Over the past few years, I&apos;ve worked on academic and personal
              projects including full-stack MERN applications,{" "}
              <span className="font-semibold text-text">Web Development</span>,
              and modern responsive interfaces. I bring a{" "}
              <span className="font-semibold text-text">
                competitive programming
              </span>{" "}
              mindset (1× ICPC Regional, 3× IUPC) to every product I build.
              Always curious, always learning — that&apos;s how I roll.
            </p>
          </RevealOnScroll>

          {/* Skill pills */}
          <StaggerContainer
            className="flex gap-2 flex-wrap mb-8"
            staggerDelay={0.05}
          >
            {[
              "Next.js",
              "TypeScript",
              "React",
              "Node.js",
              "MongoDB",
              "PostgreSQL",
              "Tailwind CSS",
              "Problem Solving",
            ].map((skill) => (
              <StaggerItem key={skill}>
                <span className="inline-block font-mono text-xs px-3 py-1.5 rounded-md border border-border bg-bg text-text2 hover:border-brand-surface hover:text-text transition-colors cursor-default">
                  {skill}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* CTA Buttons */}
          <RevealOnScroll delay={0.2}>
            <div className="flex flex-wrap items-center gap-3.5">
              <ResumeButton
                resumeUrl={SITE.resumeUrl}
                label="Download Resume"
                className="inline-flex items-center justify-center rounded-lg bg-brand-surface text-black font-medium px-6 py-2.5 text-sm hover:brightness-95 hover:shadow-[0_0_16px_rgb(var(--brand-surface)/0.35)] transition-all"
              />

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-brand/40 text-brand font-medium px-6 py-2.5 text-sm hover:bg-brand-surface/10 transition-all"
              >
                Contact
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
